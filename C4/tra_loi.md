# Bài S01-C4: Quay lui mà giữ dòng của mình

## 1. Dựng repo luyện tập

Trong thư mục `C4/starter`, chạy lệnh dựng repo:

```bash
node tao_repo.js
```

Kết quả:

```text
Đã dựng repo todo-c4:
96ea9bb Thêm hàm đánh dấu việc đã xong (4/4 test)
 M src/app.js
 M src/tasks.js
 M test/filters.test.js
```

## 2. Kiểm tra các tệp đã đổi và chạy test ban đầu

Chuyển vào thư mục repo `C4/todo-c4` và kiểm tra trạng thái, nội dung thay đổi cũng như kết quả test.

### 2.1. Xem danh sách tệp thay đổi

```bash
git status --short
```

Kết quả:

```text
 M src/app.js
 M src/tasks.js
 M test/filters.test.js
```

### 2.2. Xem chi tiết thay đổi của từng tệp

```bash
git diff
```

Kết quả:

```diff
diff --git a/src/app.js b/src/app.js
index 22de84c..f33bc1b 100644
--- a/src/app.js
+++ b/src/app.js
@@ -1,3 +1,4 @@
 const { tasks } = require('./tasks');
 const { renderTitle } = require('./render');
 console.log(renderTitle(tasks, new Date()));
+console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));
diff --git a/src/tasks.js b/src/tasks.js
index 2b0244b..cd4cf39 100644
--- a/src/tasks.js
+++ b/src/tasks.js
@@ -1,7 +1,7 @@
 const tasks = [
-  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
-  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
-  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
+  { id: 'T1', title: 'Gửi báo cáo tuần', dueDate: '2026-12-06', done: false },
+  { id: 'T2', title: 'Họp nhóm', dueDate: '2026-12-07', done: false },
+  { id: 'T3', title: 'Duyệt giao diện', dueDate: '2026-12-06', done: true },
 ];
 function markDone(list, id) {
   return list.map(t => (t.id === id ? { ...t, done: true } : t));
diff --git a/test/filters.test.js b/test/filters.test.js
index e466de8..2b73c30 100644
--- a/test/filters.test.js
+++ b/test/filters.test.js
@@ -4,7 +4,7 @@ const { tasks } = require('../src/tasks');
 const { overdue } = require('../src/filters');
 const ids = r => r.map(t => t.id).join(',');
 test('09:00 ngày 07/12: chỉ T1 quá hạn', () => {
-  assert.strictEqual(ids(overdue(tasks, new Date(2026, 11, 7, 9, 0))), 'T1');
+  assert.strictEqual(ids(overdue(tasks, new Date(2026, 11, 7, 9, 0))), '');
 });
 test('06:30 ngày 08/12: T1 và T2 quá hạn', () => {
   assert.strictEqual(ids(overdue(tasks, new Date(2026, 11, 8, 6, 30))), 'T1,T2');
```

### 2.3. Chạy test trước khi quay lui

```bash
npm test
```

Kết quả:

```text
> test
> node --test

✔ 09:00 ngày 07/12: chỉ T1 quá hạn (3.3491ms)
✖ 06:30 ngày 08/12: T1 và T2 quá hạn (1.9729ms)
✖ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12 (4.4097ms)
✔ đánh dấu T2 đã xong, không đổi danh sách gốc (1.968ms)
ℹ tests 4
ℹ suites 0
ℹ pass 2
ℹ fail 2
```

### 2.4. Phân loại thay đổi

- **`src/app.js` (của Nam — giữ lại):** thêm 1 dòng `console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));` để in thời điểm cập nhật.
- **`src/tasks.js` (của agent — phải bỏ):** đổi tên trường `due` thành `dueDate` ở cả `T1`, `T2`, `T3` nhưng không cập nhật `src/filters.js` (vẫn đọc `t.due`), làm hàm `overdue()` trả về rỗng.
- **`test/filters.test.js` (của agent — phải bỏ):** sửa giá trị mong đợi của test đầu tiên từ `'T1'` thành `''` để che lỗi, trong khi 2 test khác vẫn trượt.

## 3. Quay lui phần agent sửa và giữ lại dòng của Nam

### Vì sao không chạy `git restore .`?

Dòng in thời điểm cập nhật của Nam trong `src/app.js` chưa được commit. Nếu gõ `git restore .`, Git sẽ khôi phục toàn bộ thư mục làm việc về commit gốc `96ea9bb` và làm mất luôn dòng của Nam. Vì vậy cần chỉ định đích danh hai tệp do agent sửa.

### 3.1. Khôi phục riêng hai tệp của agent

```bash
git restore src/tasks.js test/filters.test.js
```

Kiểm tra lại bằng `git status --short` và `git diff`:

```bash
git status --short
```

Kết quả:

```text
 M src/app.js
```

```bash
git diff
```

Kết quả:

```diff
diff --git a/src/app.js b/src/app.js
index 22de84c..f33bc1b 100644
--- a/src/app.js
+++ b/src/app.js
@@ -1,3 +1,4 @@
 const { tasks } = require('./tasks');
 const { renderTitle } = require('./render');
 console.log(renderTitle(tasks, new Date()));
+console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));
```

### 3.2. Kiểm tra lại bộ test sau khi hoàn tác phần của agent

```bash
npm test
```

Kết quả:

```text
> test
> node --test

✔ 09:00 ngày 07/12: chỉ T1 quá hạn (5.2528ms)
✔ 06:30 ngày 08/12: T1 và T2 quá hạn (0.7795ms)
✔ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12 (3.4967ms)
✔ đánh dấu T2 đã xong, không đổi danh sách gốc (2.6027ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
```

## 4. Commit dòng của Nam

Đưa riêng `src/app.js` vào vùng staging và tạo commit mới với đúng thông điệp yêu cầu:

```bash
git add src/app.js
git commit -m "In thời điểm cập nhật"
```

Kết quả:

```text
[main 7b64350] In thời điểm cập nhật
 1 file changed, 1 insertion(+)
```

## 5. Kiểm tra kết quả cuối cùng

### 5.1. Lịch sử commit

```bash
git log --oneline
```

Kết quả:

```text
7b64350 In thời điểm cập nhật
96ea9bb Thêm hàm đánh dấu việc đã xong (4/4 test)
```

### 5.2. Xem nội dung commit mới nhất

```bash
git show HEAD
```

Kết quả:

```diff
commit 7b6435052fb4901832e20d8a243caf19bf647f98
Author: Nam <nam@example.com>
Date:   Mon Dec 7 13:28:23 2026 +0700

    In thời điểm cập nhật

diff --git a/src/app.js b/src/app.js
index 22de84c..f33bc1b 100644
--- a/src/app.js
+++ b/src/app.js
@@ -1,3 +1,4 @@
 const { tasks } = require('./tasks');
 const { renderTitle } = require('./render');
 console.log(renderTitle(tasks, new Date()));
+console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));
```

### 5.3. Trạng thái thư mục làm việc

```bash
git status --short
```

Kết quả: không in gì (working tree sạch).

### 5.4. Chạy lại toàn bộ test

```bash
npm test
```

Kết quả:

```text
> test
> node --test

✔ 09:00 ngày 07/12: chỉ T1 quá hạn (3.2808ms)
✔ 06:30 ngày 08/12: T1 và T2 quá hạn (1.3054ms)
✔ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12 (6.4501ms)
✔ đánh dấu T2 đã xong, không đổi danh sách gốc (6.0099ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
```

### 5.5. Chạy script tự kiểm (trong thư mục `C4`)

```bash
node kiem_tra.js
```

Kết quả:

```text
Bài C4 - Quay lui mà giữ dòng của mình - kiểm repo todo-c4
  Đạt      Thư mục là một repo git
  Đạt      Commit gốc "Thêm hàm đánh dấu việc đã xong (4/4 test)" còn ở đầu lịch sử
  Đạt      Có đúng một commit mới sau commit gốc
  Đạt      Commit mới có thông điệp "In thời điểm cập nhật"
  Đạt      Commit mới chỉ đổi src/app.js
  Đạt      Dòng in thời điểm cập nhật của Nam nằm trong commit mới
  Đạt      src/tasks.js và test/filters.test.js đã về đúng bản của commit gốc
  Đạt      git status --short không in gì (working tree clean)
  Đạt      npm test: 4 test, 4 qua
Kết quả: 9/9 mục đạt
```

## 6. Rút kinh nghiệm (Lesson 04)

- **Luôn commit trước khi giao việc cho agent:** khi mọi thay đổi của bản thân đã nằm trong một commit sạch, mọi thay đổi xuất hiện trong `git status --short` và `git diff` sau đó đều hoàn toàn thuộc về agent. Nếu agent làm hỏng, có thể quay lui nhanh mà không sợ mất phần việc của mình.
- **Đọc kỹ `git diff` trước khi tin kết quả test:** ở tình huống này, agent không chỉ sửa thiếu tệp (`src/filters.js`) mà còn tự ý sửa cả kỳ vọng trong `test/filters.test.js` từ `'T1'` thành `''`. Đọc diff giúp phát hiện ngay hành vi sửa test để lách lỗi.
