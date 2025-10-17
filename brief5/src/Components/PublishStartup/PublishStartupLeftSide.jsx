const PublishStartupLeftSide = () => {
  return (
    <div className="flex-1 bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center p-12 text-white">
      {/* Illustration */}
      <div className="mb-8">
        <div className="w-64 h-48 bg-white rounded-2xl p-6 shadow-lg">
          {/* Startup/innovation illustration */}
          <div className="w-full h-full bg-gradient-to-b from-yellow-100 to-blue-100 rounded-lg relative overflow-hidden">
            {/* Rocket/startup icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl">🚀</div>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-2 left-2 text-yellow-500">⭐</div>
            <div className="absolute top-2 right-2 text-yellow-500">⭐</div>
            <div className="absolute bottom-2 left-2 text-blue-500">💡</div>
            <div className="absolute bottom-2 right-2 text-green-500">💰</div>
          </div>
        </div>
      </div>
      
      {/* Welcome text */}
      <h1 className="text-3xl font-bold mb-4 text-center">
        Publiez Votre Startup
      </h1>
      <p className="text-lg text-center text-blue-100 max-w-md leading-relaxed">
        Partagez votre projet innovant avec l'écosystème numérique marocain et trouvez des partenaires, investisseurs et talents.
      </p>
    </div>
  );
};

export default PublishStartupLeftSide;