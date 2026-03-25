import Image from "next/image";

const DxFooterImg = () => {
  return (
    <div
      style={{
        backgroundImage: "url('/images/footer-section.png')",
        backgroundAttachment: "fixed",
        backgroundPosition: "bottom",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        aspectRatio: "1536 / 270",
      }}
    ></div>
  );
};

export default DxFooterImg;

// <Image
//   src={"/images/footer-section.png"}
//   alt="footer-image"
//   width={1000}
//   height={1000}
//   className="dx-footer-img"
// />;
