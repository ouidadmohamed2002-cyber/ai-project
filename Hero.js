const { useState } = React;

const Button = ({ children, className }) => {
  return (
    <button className={`px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:scale-105 ${className}`}>
      {children}
    </button>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight animate-fade-in">
          Ouidad
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed animate-fade-in-delay">
          Aspiring Front-End Developer | Passionate about creative web experiences
        </p>

        {/* CTA Button */}
        <div className="animate-scale-in pt-8">
          <Button className="bg-purple-600 text-white hover:bg-purple-500 shadow-purple-400">
            View My Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

// Render the Hero component
ReactDOM.createRoot(document.getElementById("root")).render(<Hero />);