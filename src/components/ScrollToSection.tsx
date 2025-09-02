import { useRef } from "react";
export default function ScrollToSection() {
  const sectionRef = useRef(null);
  const handleScroll = () => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div>
      <div >
        <button onClick={handleScroll}>Đi tới phần nội dung</button>
      </div>
      <div>
        <p>
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.

          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
          Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.

        </p>
        <p>Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.

        </p>
      </div>
      <div
        ref={sectionRef}
      >
        phần mục tiêu
      </div>
      <div >
        <p>Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
            Đây là đoạn nội dung giả lập phía trên. Kéo xuống dưới sẽ thấy phần nội dung mục tiêu.
        </p>
      </div>
    </div>
  );
}
