import fs from 'node:fs';
import path from 'node:path';
import { parseFrontmatter } from 'astro/markdown';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');

const ALLOWED_TAGS = new Set([
  'AI Agent',
  'AI 产品经理',
  'Vibe Coding',
  'Agent Skills',
  'AI 工程',
  '生成式 AI',
  '产品设计',
  '数据分析',
  '用户增长',
  '内容创作',
  '设计系统',
  '前端',
  '知识管理',
  '效率工具',
  '个人博客',
  '魔兽世界',
]);

const PLACEHOLDER_ALTS = new Set(['', 'img', 'image', '图片', 'screenshot', 'pic', 'photo']);

const errors = [];

function addError(file, message) {
  errors.push(`${path.relative(ROOT, file)}: ${message}`);
}

function stripNonProse(body) {
  let s = body;
  s = s.replace(/```[\s\S]*?```/g, '');
  s = s.replace(/`[^`\n]+`/g, '');
  s = s.replace(/<[^>]+>/g, '');
  s = s.replace(/!?\[[^\]]*\]\([^)]+\)/g, '');
  return s;
}

function checkLocalAsset(file, label, assetPath) {
  if (!assetPath) return;
  if (/^https?:\/\//i.test(assetPath)) {
    addError(file, `${label} 使用了外部链接（应本地化到 public/images/）：${assetPath}`);
    return;
  }
  if (!assetPath.startsWith('/')) {
    addError(file, `${label} 应使用以 /images/ 开头的绝对路径：${assetPath}`);
    return;
  }
  const diskPath = path.join(PUBLIC_DIR, assetPath.slice(1));
  if (!fs.existsSync(diskPath)) {
    addError(file, `${label} 指向的本地文件不存在：${assetPath}`);
  }
}

function checkCommonBody(file, body) {
  const bodyNoCode = body.replace(/```[\s\S]*?```/g, '');

  // Check H1 in body
  if (/^#\s+/m.test(bodyNoCode)) {
    addError(file, '正文包含 H1 标题（# ），请改用 H2（## ）');
  }

  // Check numbered H2
  for (const match of bodyNoCode.matchAll(/^##\s+(.+)$/gm)) {
    const title = match[1].trim();
    if (/^(\d+[.、\s]|[一二三四五六七八九十]+[、.])/.test(title)) {
      addError(file, `H2 标题不应包含编号：“## ${title}”`);
    }
  }

  // Check horizontal rules
  if (/^-{3,}\s*$/m.test(bodyNoCode)) {
    addError(file, '正文包含 --- 分割线（模板已为 H2 自动添加细线，请移除）');
  }

  // Check Markdown images
  for (const match of bodyNoCode.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) {
    const alt = match[1].trim();
    const url = match[2].trim();
    checkLocalAsset(file, '正文插图', url);
    if (PLACEHOLDER_ALTS.has(alt.toLowerCase())) {
      addError(file, `正文插图缺少有效 alt 描述（当前为 “${alt}”）：${url}`);
    }
  }

  // Check raw HTML <img> (only allow inside .book-cover-grid)
  const bodyWithoutAllowedGrid = bodyNoCode.replace(
    /<div class="book-cover-grid">[\s\S]*?<\/div>/g,
    (block) => {
      for (const m of block.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/g)) {
        checkLocalAsset(file, '双封展示图', m[1]);
      }
      return '';
    },
  );
  for (const match of bodyWithoutAllowedGrid.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/g)) {
    addError(file, `正文不应手写 HTML <img>（头图请用 cover，Logo 请用 logo，插图请用 Markdown）：${match[1]}`);
  }

  // Check prose quotes (no straight "" around CJK, no corner 「」)
  const prose = stripNonProse(body);
  if (/"[^"\n]*[\u4e00-\u9fff][^"\n]*"/.test(prose)) {
    addError(file, '正文中文段落存在英文直引号 ""，请统一为中文弯引号 “”');
  }
  if (/[「」]/.test(prose)) {
    addError(file, '正文存在直角引号 「」，请统一为中文弯引号 “”');
  }
}

function checkCollection(dir, type) {
  const fullDir = path.join(ROOT, 'src/content', dir);
  const files = fs.globSync('**/[^_]*.{md,mdx}', { cwd: fullDir }).sort();
  const articleNumbers = new Map();
  const permalinks = new Map();

  for (const filename of files) {
    const file = path.join(fullDir, filename);
    if (!fs.statSync(file).isFile()) continue;
    if (path.dirname(filename) !== '.') {
      addError(file, '文件须直接放在栏目目录下');
    }

    const content = fs.readFileSync(file, 'utf8');
    let parsed;
    try {
      parsed = parseFrontmatter(content);
    } catch (error) {
      addError(file, `frontmatter 解析失败：${error.message}`);
      continue;
    }
    const { content: body, frontmatter: data } = parsed;
    const title = typeof data.title === 'string' ? data.title : '';
    if (path.parse(filename).name !== title) {
      addError(file, '去掉扩展名后的文件名必须与完整 title 逐字一致，包括编号、空格与标点');
    }
    const slug = data.slug;
    if (typeof slug !== 'string' || !slug.trim()) {
      addError(file, '须显式填写非空字符串 slug 以固定永久链接');
    } else if (permalinks.has(slug)) {
      addError(file, `永久链接 /${dir}/${slug}/ 已用于 ${permalinks.get(slug)}`);
    } else {
      permalinks.set(slug, filename);
    }

    checkCommonBody(file, body);

    if (data.cover) checkLocalAsset(file, 'cover', data.cover);
    if (data.logo) checkLocalAsset(file, 'logo', data.logo);

    if (type === 'vibe-coding') {
      const parts = title.match(/^([^：]+)：(.+)$/);
      if (!parts || parts[1] !== parts[1].trim() || parts[2] !== parts[2].trim() || title.includes('—')) {
        addError(file, 'vibe-coding 标题应使用“项目名：一句话定位”格式，使用全角冒号');
      }
      if (!data.cover) {
        addError(file, 'vibe-coding 缺少 cover 字段');
      }
      if (!/^##\s+当前状态\s*$/m.test(body)) {
        addError(file, 'vibe-coding 缺少标准结尾章节 “## 当前状态”');
      }
    }

    if (type === 'writing') {
      const number = title.match(/^No\. ([1-9]\d*): \S.*$/)?.[1];
      if (!number) {
        addError(file, 'writing 标题应使用“No. N: 文章标题”格式，N 为无前导零的正整数');
      } else if (articleNumbers.has(number)) {
        addError(file, `writing 编号 No. ${number} 已用于 ${articleNumbers.get(number)}`);
      } else {
        articleNumbers.set(number, filename);
      }

      const tags = Array.isArray(data.tags) ? data.tags : [];
      if (tags.length === 0 || tags.length > 4) {
        addError(file, `writing 标签数量应为 1–4 个（当前 ${tags.length} 个）`);
      }
      for (const tag of tags) {
        if (!ALLOWED_TAGS.has(tag)) {
          addError(file, `writing 使用了规范词表之外的标签：“${tag}”`);
        }
      }
    }
  }
}

checkCollection('vibe-coding', 'vibe-coding');
checkCollection('writing', 'writing');

if (errors.length > 0) {
  console.error(`内容校验未通过，共发现 ${errors.length} 处问题：\n`);
  for (const err of errors) {
    console.error(`- ${err}`);
  }
  process.exit(1);
}

console.log('内容校验通过：vibe-coding 与 writing 全部符合 CONTENT_GUIDE.md 规范。');
