import Image from "next/image";

export default function GroupAvatar({ avatars = [], limit = 4 }) {
  const visible = avatars.slice(0, limit);
  const remaining = avatars.length - limit;

  return (
    <div className="group-avatar">
      {visible.map((src, idx) => (
        <div key={idx} className="avatar">
          <Image src={src} alt={`avatar-${idx}`} fill className="avatar-img" />
        </div>
      ))}

      {remaining > 0 && <div className="avatar-more">{remaining}+</div>}
    </div>
  );
}
