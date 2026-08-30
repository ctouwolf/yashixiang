// 轻量代码高亮：无需引入 Shiki/Prism 等重依赖，纯正则着色，足够文档展示。
// 返回 token 序列，由 CodeBlock 渲染。

export interface Token {
  text: string;
  cls: string;
}

const KEYWORDS = new Set([
  "const","let","var","function","return","import","from","export","class",
  "async","await","def","in","if","else","for","while","print","use","pub","fn",
  "true","false","null","None","True","False","new","and","or","not","struct","type",
]);

function push(tokens: Token[], text: string, cls: string) {
  if (text) tokens.push({ text, cls });
}

export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  const re = /(\/\/[^\n]*|#[^\n]*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)|(\n)|([{}[\]()=+*/<>,:;&|!?.@-]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) push(tokens, code.slice(last, m.index), "");
    const [full, comment, str, num, word, nl, punct] = m;
    if (comment) push(tokens, full, "text-zinc-500 italic");
    else if (str) push(tokens, full, "text-emerald-600");
    else if (num) push(tokens, full, "text-rose-600");
    else if (word) {
      if (KEYWORDS.has(word)) push(tokens, full, "text-violet-600");
      else push(tokens, full, "text-sky-800");
    } else if (nl) push(tokens, full, "");
    else push(tokens, full, "text-zinc-400");
    last = re.lastIndex;
  }
  if (last < code.length) push(tokens, code.slice(last), "");
  return tokens;
}
