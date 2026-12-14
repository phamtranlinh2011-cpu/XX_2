import questions, { QUESTION_BANK_META } from '../questions.js';

const errors = [];
const assert = (condition, message) => { if (!condition) errors.push(message); };
const expectedCount = 219;
const expectedPages = 43;
const sessionSize = 50;
const expectedTopicCounts = {
  STATE: 55,
  LAW: 64,
  LIABILITY: 37,
  CONSTITUTION: 12,
  LABOR: 16,
  CRIMINAL: 13,
  CIVIL: 22
};

assert(Array.isArray(questions), 'questions phải là một mảng');
assert(questions.length === expectedCount, `Ngân hàng phải có ${expectedCount} câu, hiện có ${questions.length}`);
assert(QUESTION_BANK_META?.questionCount === questions.length, 'QUESTION_BANK_META.questionCount không khớp số câu');
assert(QUESTION_BANK_META?.sourcePages === expectedPages, `Số trang PDF nguồn phải là ${expectedPages}`);
assert(QUESTION_BANK_META?.version === '3.0.0', 'Phiên bản ngân hàng câu hỏi chưa cập nhật');
assert(Array.isArray(QUESTION_BANK_META?.topics), 'Thiếu danh sách nhóm chủ đề trong metadata');
assert(new Set(questions.map((item) => item.id)).size === questions.length, 'ID câu hỏi bị trùng');

const topicIds = QUESTION_BANK_META.topics.map((topic) => topic.id);
for (const [topicId, expected] of Object.entries(expectedTopicCounts)) {
  const items = questions.filter((item) => item.chapter === topicId);
  assert(items.length === expected, `${topicId}: phải có ${expected} câu, hiện có ${items.length}`);
  const meta = QUESTION_BANK_META.topics.find((topic) => topic.id === topicId);
  assert(meta?.count === expected, `${topicId}: số lượng trong metadata chưa khớp`);
  assert(items.every((item) => item.topic && item.topicDescription && item.question), `${topicId}: có câu thiếu chủ đề hoặc nội dung`);
}
assert(topicIds.length === Object.keys(expectedTopicCounts).length, 'Số lượng nhóm chủ đề không khớp');

const optionCounts = {};
const sourceNumbers = new Set();
for (const item of questions) {
  assert(typeof item.id === 'string' && item.id.length > 0, `Câu ${item.sourceNumber}: thiếu ID`);
  assert(topicIds.includes(item.chapter), `${item.id}: nhóm chủ đề không hợp lệ (${item.chapter})`);
  assert(typeof item.question === 'string' && item.question.trim().length >= 8, `${item.id}: câu hỏi quá ngắn hoặc rỗng`);
  assert(Array.isArray(item.options) && item.options.length === 4, `${item.id}: phải giữ đủ 4 lựa chọn như tài liệu PDF`);
  optionCounts[item.options?.length] = (optionCounts[item.options?.length] || 0) + 1;
  if (Array.isArray(item.options)) {
    assert(item.options.every((option) => typeof option === 'string' && option.trim().length > 0), `${item.id}: có lựa chọn trống`);
    assert(new Set(item.options.map((option) => option.trim().toLowerCase())).size === item.options.length, `${item.id}: có lựa chọn trùng nhau`);
  }
  assert(Number.isInteger(item.answerIndex) && item.answerIndex >= 0 && item.answerIndex < (item.options?.length || 0), `${item.id}: answerIndex không hợp lệ`);
  assert(typeof item.explanation === 'string' && item.explanation.includes('PDF nguồn'), `${item.id}: thiếu ghi chú đối chiếu nguồn`);
  assert(typeof item.sourceHighlightedAnswer === 'string' && item.sourceHighlightedAnswer.length > 0, `${item.id}: thiếu đáp án tô xanh trong PDF`);
  assert(item.options?.[item.answerIndex] === item.sourceHighlightedAnswer, `${item.id}: answerIndex không trỏ đến lựa chọn được tô xanh trong PDF`);
  assert(['A', 'B', 'C', 'D'].includes(item.sourceAnswerLetter), `${item.id}: nhãn đáp án gốc không hợp lệ`);
  assert(Number.isInteger(item.sourcePage) && item.sourcePage >= 2 && item.sourcePage <= expectedPages, `${item.id}: số trang nguồn không hợp lệ`);
  assert(Number.isInteger(item.sourceNumber) && item.sourceNumber >= 1 && item.sourceNumber <= expectedCount, `${item.id}: số câu nguồn không hợp lệ`);
  assert(!sourceNumbers.has(item.sourceNumber), `${item.id}: số câu nguồn bị trùng`);
  sourceNumbers.add(item.sourceNumber);
  assert(item.id === `PLDC-FINAL-${String(item.sourceNumber).padStart(3, '0')}`, `${item.id}: ID không khớp số câu nguồn`);
}
assert(sourceNumbers.size === expectedCount, 'Dãy số câu nguồn chưa đủ 1–219');
assert(optionCounts[4] === expectedCount, 'Tất cả câu hỏi phải có 4 lựa chọn');

const shuffle = (input) => {
  const result = [...input];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

for (let run = 0; run < 100; run++) {
  const picked = shuffle(questions).slice(0, sessionSize);
  assert(picked.length === sessionSize, `Lượt random ${run + 1}: không đủ ${sessionSize} câu`);
  assert(new Set(picked.map((item) => item.id)).size === sessionSize, `Lượt random ${run + 1}: bị lặp câu`);
  assert(picked.every((item) => questions.some((source) => source.id === item.id)), `Lượt random ${run + 1}: có câu không thuộc ngân hàng`);
}

const answerPositions = Array(4).fill(0);
for (const item of questions) answerPositions[item.answerIndex]++;
assert(Math.max(...answerPositions) - Math.min(...answerPositions) <= 1, 'Vị trí đáp án A/B/C/D chưa được cân bằng');

const incomplete = questions.filter((item) => item.sourceNote);
assert(incomplete.length === 1 && incomplete[0].sourceNumber === 188, 'Các ghi chú lỗi nguồn cần được rà soát');
assert(incomplete[0]?.sourceNote.includes('thiếu nhãn D'), 'Câu 188 cần ghi rõ lựa chọn D bị thiếu nhãn trong PDF');
const legalWarnings = questions.filter((item) => item.legalWarning);
const expectedWarningNumbers = [157, 160, 162, 163, 166, 168, 169, 170, 174, 175, 182, 192, 193, 198, 200, 202, 208, 209, 212, 218];
assert(legalWarnings.length === expectedWarningNumbers.length, `Phải có ${expectedWarningNumbers.length} cảnh báo pháp lý, hiện có ${legalWarnings.length}`);
for (const number of expectedWarningNumbers) {
  const item = questions.find((question) => question.sourceNumber === number);
  assert(typeof item?.legalWarning === 'string' && item.legalWarning.length > 20, `Câu ${number}: thiếu cảnh báo cập nhật pháp luật`);
}

if (errors.length) {
  console.error('FAIL — Có lỗi trong ngân hàng câu hỏi:');
  for (const error of errors) console.error(`• ${error}`);
  process.exit(1);
}

console.log('PASS — Ngân hàng Pháp luật đại cương cuối kỳ hợp lệ.');
console.log(`• ${questions.length} câu được trích từ PDF ${expectedPages} trang; số câu nguồn 1–219 liên tục.`);
console.log(`• Phân bố chủ đề: ${Object.entries(expectedTopicCounts).map(([key, count]) => `${key} ${count}`).join('; ')}.`);
console.log(`• ${optionCounts[4]} câu có đủ 4 lựa chọn; mỗi câu lưu một phương án đáp án nguồn và answerIndex trỏ đúng vào phương án đó.`);
console.log(`• Vị trí đáp án sau xáo trộn cố định A/B/C/D: ${answerPositions.join('/')}.`);
console.log(`• 100 lượt mô phỏng đề trộn có đúng ${sessionSize} câu, không lặp.`);
console.log('• Câu 188 có cảnh báo về lựa chọn D bị thiếu trong PDF nguồn.');
console.log(`• ${legalWarnings.length} câu có cảnh báo cần đối chiếu văn bản pháp luật/giáo trình mới hơn; đáp án gốc PDF vẫn được giữ.`);
