import logoImage from "@/assets/uwp-logo.png";

interface LogoProps {
  className?: string;
}

const Logo = ({ className = "h-16 md:h-20" }: LogoProps) => {
  return (
    <div className="flex items-center">
      <img 
        src={logoImage} 
        alt="The Ultimate Wellness Program" 
        className={`${className} w-auto`}
      />
    </div>
  );
};

export default Logo;
