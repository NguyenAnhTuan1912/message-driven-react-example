# Message Driven React Example

## About

Đây là một ứng dụng đơn giản để ví dụ về message-driven trong react. Với những ai quen với Redux thì Message (bao gồm Command và Payload) của mình nó giống với Action + Payload, nhưng cách subscribe "Action" của mình thì lại linh hoạt hơn Redux, mình thích thì có thể bỏ đi bất kì "Action" nào mà không cần phải sửa code trong Reducer.

Ý tưởng của mã nguồn trong app mẫu này thì mình lấy từ:
- Kỹ thuật Event Emitter Pattern (hay trong hệ thống thì người ta gọi là Event-Driven Achitecture).
- Phương pháp subcribe listener của Lexical (một thư viên Rich Text Editor của Meta).

## How does it work?

Trong core có một thành phần gọi là processor, nó sẽ có 2 thuộc tính là Message Queue và Listeners (được map bởi ID của Command). Khi một message được gửi tới thì nó sẽ xử lý như sau:

1. Lấy message ra khỏi queue.
2. Lấy command trong message được gửi tới.
3. Lấy listener tương ứng với command id.
4. Gọi state getter (được external state store subscribe vào trong processor), truyền vào cho listener.
5. Listener trả về state mới.
6. Gọi state setter để gán lại state mới cho external state store.
7. Quay lại bước 1.

Mình sẽ nói rõ hơn từng chi tiết trong bài blog của mình.

## Demo

Bạn có thể xem demo ở kênh youtube của mình tại đây: https://youtu.be/CgRLPvqnBX8
