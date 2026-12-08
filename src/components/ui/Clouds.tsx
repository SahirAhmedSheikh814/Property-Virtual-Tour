const Clouds = () => {
    const topClouds = [
      "/assets/animations/cloud-1.png",
      "/assets/animations/cloud-6.png",
      "/assets/animations/cloud-2.png",
      "/assets/animations/cloud-4.png",
    ];
  
    const bottomClouds = [
      "/assets/animations/cloud-1.png",
      "/assets/animations/cloud-6.png",
      "/assets/animations/cloud-2.png",
      "/assets/animations/cloud-4.png",
    ];
  
    return (
      <div className="clouds-wrapper absolute flex flex-col w-full h-[100vh] z-50 pointer-events-none top-0 overflow-hidden">
  
        {/* Top Clouds */}
        <div className="top-clouds w-full absolute top-[-10vh]">
          {topClouds.map((src, i) => (
            <img
              key={i}
              width={440}
              height={348}
              alt={`cloud-${i}`}
              src={src}
              className={`cloud absolute top-[-5%] w-[80vw] max-w-[500px] backface-hidden cloud-move-right`}
              style={{
                left: `${i * 20}%`,
                animationDuration: `${30 + i * 10}s`
              }}
            />
          ))}
        </div>
  
        {/* Bottom Clouds */}
        <div className="bottom-clouds w-full absolute bottom-[35vh]">
          {bottomClouds.map((src, i) => (
            <img
              key={i}
              width={440}
              height={348}
              alt={`cloud-bottom-${i}`}
              src={src}
              className={`cloud absolute top-[-5%] w-[80vw] max-w-[500px] will-change-transform backface-hidden cloud-move-right`}
              style={{ animationDuration: `${35 + i * 12}s` }}
            />
          ))}
        </div>
      </div>
    );
  };
  
  export default Clouds;