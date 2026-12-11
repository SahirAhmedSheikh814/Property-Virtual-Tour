const Clouds = () => {
  const topClouds = [
    "/assets/animations/cloud-1.png",
    "/assets/animations/cloud-6.png",
    "/assets/animations/cloud-2.png",
  ];

  const bottomClouds = [
    "/assets/animations/cloud-4.png",
    "/assets/animations/cloud-1.png",
  ];

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden opacity-35 mix-blend-screen">
      {/* Top Clouds */}
      <div className="absolute inset-x-0 top-[-8vh]">
        {topClouds.map((src, i) => (
          <img
            key={`top-${i}`}
            width={440}
            height={348}
            alt=""
            aria-hidden="true"
            src={src}
            loading="lazy"
            className="cloud-drift absolute top-0 w-[60vw] max-w-[460px]"
            style={{
              left: `${i * 30 - 5}%`,
              animationDuration: `${42 + i * 14}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom Clouds */}
      <div className="absolute inset-x-0 bottom-[18vh]">
        {bottomClouds.map((src, i) => (
          <img
            key={`bot-${i}`}
            width={440}
            height={348}
            alt=""
            aria-hidden="true"
            src={src}
            loading="lazy"
            className="cloud-drift absolute top-0 w-[65vw] max-w-[480px]"
            style={{
              left: `${15 + i * 42}%`,
              animationDuration: `${48 + i * 16}s`,
              animationDelay: `-${i * 12}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Clouds;
