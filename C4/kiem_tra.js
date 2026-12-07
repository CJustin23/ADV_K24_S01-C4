// Bài C4 - tự kiểm.  Chạy trong thư mục C4:  node kiem_tra.js
// Kiểm repo khác:  node kiem_tra.js duong/dan/todo-c4
'use strict';
const fs = require('fs');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const repo = K.tepBaiLam(__dirname, 'todo-c4');
const k = K.taoBaiKiem('C4', 'Quay lui mà giữ dòng của mình - kiểm repo ' + path.basename(repo));
const g = lenh => K.chay(lenh, repo);
if (!k.muc('Thư mục là một repo git', K.laRepo(repo), 'Chạy node tao_repo.js trong thư mục starter trước.')) { k.ketLuan(); return; }

const log = g('git log --format=%s').out.trim().split('\n').filter(Boolean);
k.muc('Commit gốc "Thêm hàm đánh dấu việc đã xong (4/4 test)" còn ở đầu lịch sử',
  log[log.length - 1] === 'Thêm hàm đánh dấu việc đã xong (4/4 test)', 'git log: ' + log.join(' | '));
k.muc('Có đúng một commit mới sau commit gốc', log.length === 2, `git log có ${log.length} commit.`);
k.muc('Commit mới có thông điệp "In thời điểm cập nhật"', log.length >= 2 && log[0].trim() === 'In thời điểm cập nhật',
  'Thông điệp commit mới nhất: ' + (log[0] || '(không có)'));
const tepDoi = log.length >= 2 ? g('git diff --name-only HEAD~1 HEAD').out.trim().split('\n').filter(Boolean) : [];
k.muc('Commit mới chỉ đổi src/app.js', tepDoi.length === 1 && tepDoi[0] === 'src/app.js',
  'Commit mới đổi: ' + (tepDoi.join(', ') || '(không tệp nào)'));
const app = g('git show HEAD:src/app.js').out.replace(/\r\n/g, '\n');
k.muc('Dòng in thời điểm cập nhật của Nam nằm trong commit mới', app === M.TODO_APP['src/app.js'] + M.DONG_CUA_NAM,
  'src/app.js trong commit mới nhất chưa giống bản của Nam (bản gốc thêm đúng một dòng console.log).');
const giongGoc = ['src/tasks.js', 'test/filters.test.js'].filter(t => {
  const p = path.join(repo, t);
  return fs.existsSync(p) && K.chuanDong(fs.readFileSync(p, 'utf8')) === M.TODO_APP[t];
});
k.muc('src/tasks.js và test/filters.test.js đã về đúng bản của commit gốc', giongGoc.length === 2,
  'Còn khác commit gốc: ' + ['src/tasks.js', 'test/filters.test.js'].filter(t => !giongGoc.includes(t)).join(', '));
const st = g('git status --short').out.trim();
k.muc('git status --short không in gì (working tree clean)', st === '', 'git status --short:\n             ' + st.split('\n').join('\n             '));
const t = K.chayTest(repo);
k.muc('npm test: 4 test, 4 qua', t.tests === 4 && t.pass === 4 && t.fail === 0, `tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);
k.ketLuan();
