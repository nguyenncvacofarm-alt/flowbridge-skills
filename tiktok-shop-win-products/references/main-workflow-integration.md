# Nối vào workflow chính (Cô Nấm review)

Hai việc: thay bộ lọc node 3 cho đúng, và để node 5 ưu tiên sản phẩm đã chấm điểm. Chưa chạy thử trên workflow thật của người dùng, nên làm trên bản sao.

## Node 3: lỗi so khớp chuỗi con
Bản cũ có dòng `padded.includes(' k ') || text.includes(k)`: nhánh sau khớp chuỗi con nên "áo" loại cả "táo", "cháo", "len" loại "viên", và "chống nắng" loại kem chống nắng. Thay hàm `isFashion` / `isJunk` bằng so khớp nguyên từ, giữ nguyên ngưỡng cũ:

```js
const norm = (s) => ' ' + String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ';
const hasPhrase = (title, list) => { const t = norm(title); return list.some((k) => t.includes(' ' + k + ' ')); };
const isJunk = (t) => hasPhrase(t, JUNK_PATTERNS);
const isFashion = (t) => hasPhrase(t, FASHION_KEYWORDS);
```
Trong `FASHION_KEYWORDS` bỏ `chống nắng`, `len`, `nỉ`, `body`, `short` (hoặc đổi thành cụm rõ nghĩa: `áo chống nắng`, `áo len`, `áo nỉ`, `bodysuit`).

## Node 5: ưu tiên sản phẩm tiềm năng
Từ 1.4.0 tab `san_pham_tiem_nang` (và `Sản Phẩm Win`) chứa mọi ngành, kể cả thời trang và phụ kiện điện thoại. Nếu reviewhub không muốn các ngành đó thì node đọc tab phải tự lọc cột `category` (hoặc giữ bộ lọc `isFashion` của node 3 ở trên); workflow snapshot không còn loại giúp.

Thêm trước node 5 một node Google Sheets đọc tab `san_pham_tiem_nang`, lọc dòng có `trang_thai` trống, sắp theo `diem` giảm dần. Node 5 lấy sản phẩm đầu tiên chưa dùng trong 30 ngày (đã có lịch sử ở node 4); không còn sản phẩm nào thì rơi về luồng cũ (feed AccessTrade + node 3). Sau khi quay xong, ghi `trang_thai` = `đã quay` vào tab để lần sau không chọn lại.

## Node 2: chống chỉ dẫn gài
Dán đoạn lọc trong `research-modules.md` để tên sản phẩm chứa câu lệnh lạ không lọt vào prompt.
