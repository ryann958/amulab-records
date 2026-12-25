import Image from "next/image";

export default function AmulabWordmark() {
  return (
    <>
      <Image
        alt=""
        className="wordmark__logo"
        height={42}
        src="/images/amulab-logo.png"
        width={42}
      />
      <span className="wordmark__name">
        <span>AMULAB</span>
        <span className="wordmark__sub">RECORDS</span>
      </span>
    </>
  );
}
