import logoImage from "@/assets/uwp-logo.png";

const Logo = () => {
  return (
    <div className="flex items-center">
      <img 
        src={logoImage} 
        alt="The Ultimate Wellness Program" 
        className="h-12 md:h-14 w-auto"
      />
    </div>
  );
};

export default Logo;
