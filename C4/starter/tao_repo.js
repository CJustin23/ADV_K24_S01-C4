// Bài C4 - dựng repo luyện tập todo-c4 (chạy một lần, trong thư mục C4/starter):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', '..', 'cong_cu', 'du_an_mau.js'));
const A = M.TODO_APP;

M.taoRepo(path.join(__dirname, '..', 'todo-c4'), [
  { thongDiep: 'Thêm hàm đánh dấu việc đã xong (4/4 test)', tep: A },
], {
  // Nam thêm một dòng, chưa commit
  'src/app.js': A['src/app.js'] + M.DONG_CUA_NAM,
  // Agent đổi tên trường ngày hạn và sửa mong đợi của một test
  'src/tasks.js': M.doiTenDue(A['src/tasks.js']),
  'test/filters.test.js': A['test/filters.test.js'].replace("new Date(2026, 11, 7, 9, 0))), 'T1')", "new Date(2026, 11, 7, 9, 0))), '')"),
});
