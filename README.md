## Giải thích Logic xử lý Play/Pause khi cuộn trang (Auto-play on Scroll)

Để đạt hiệu năng tối ưu và tránh tình trạng nhiều video cùng phát một lúc gây thắt nút cổ chai (bottleneck) hệ thống, ứng dụng sử dụng **Intersection Observer API** thay vì lắng nghe sự kiện `window.onscroll` truyền thống.

1. **Khởi tạo Bộ quan sát (Observer):**
   Mỗi `VideoCard` sẽ tự quản lý một `Intersection Observer` riêng thông qua React `useEffect`. Bộ quan sát này sẽ theo dõi phần tử DOM `<video>`.

2. **Cấu hình Threshold:**
   Cấu hình `threshold: 0.6`, nghĩa là sự kiện kích hoạt (trigger) chỉ xảy ra khi **ít nhất 60% diện tích** của thẻ video đó lọt vào vùng nhìn thấy (Viewport) của người dùng.

3. **Cơ chế hoạt động:**
   - **Khi cuộn tới (isIntersecting = true):** Video chiếm phần lớn màn hình sẽ kích hoạt hàm `video.play()`. Đồng thời cập nhật state `isPlaying = true`.
   - **Khi cuộn qua (isIntersecting = false):** Ngay khi video bị đẩy ra khỏi khung nhìn, hàm `video.pause()` lập tức được gọi giúp giải phóng bộ nhớ đệm và CPU.

4. **Tối ưu dọn dẹp (Cleanup):**
   Khi Component bị unmount, hàm dọn dẹp `observer.unobserve()` được gọi để tránh rò rỉ bộ nhớ (Memory leak).# tung
