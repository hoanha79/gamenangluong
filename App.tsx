
import React, { useState, useEffect } from 'react';
import CityMap from './components/CityMap';
import StatusBar from './components/StatusBar';
import GuideCharacter from './components/GuideCharacter';
import MiniGameModal from './components/MiniGameModal';
import QuizModal from './components/QuizModal';
import { CityLocation, EnergyType, MiniGame, QuizQuestion } from './types';
import { INITIAL_CITY_LOCATIONS, INITIAL_CO2, INITIAL_GREEN_POINTS, QUIZZES } from './constants';

const App: React.FC = () => {
  const [co2Level, setCo2Level] = useState(INITIAL_CO2);
  const [greenPoints, setGreenPoints] = useState(INITIAL_GREEN_POINTS);
  const [cityLocations, setCityLocations] = useState<CityLocation[]>(INITIAL_CITY_LOCATIONS);
  const [guideMessage, setGuideMessage] = useState(
    "Chào mừng đến với Thành Phố Năng Lượng Xanh! Hãy cùng nhau xây dựng một tương lai bền vững nhé!"
  );
  
  const [activeMiniGame, setActiveMiniGame] = useState<MiniGame | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [lastCompletedLocation, setLastCompletedLocation] = useState<CityLocation | null>(null);

  const handleLocationClick = (location: CityLocation) => {
    if (location.installedEnergy) {
      setGuideMessage(`Nơi này đã được lắp đặt nhà máy năng lượng ${location.installedEnergy} rồi. Hãy thử một nơi khác!`);
      return;
    }
    setGuideMessage(`Tuyệt vời! Chúng ta hãy lắp đặt nhà máy năng lượng ${location.allowedEnergy} tại ${location.name}.`);
    setActiveMiniGame({ type: location.allowedEnergy, locationId: location.id });
  };

  const handleMiniGameClose = () => {
    setActiveMiniGame(null);
  };
  
  const handleMiniGameComplete = (success: boolean) => {
    if (success && activeMiniGame) {
      const location = cityLocations.find(l => l.id === activeMiniGame.locationId);
      if(location) {
          setLastCompletedLocation(location);
          const quizForType = QUIZZES[location.allowedEnergy];
          const randomQuiz = quizForType[Math.floor(Math.random() * quizForType.length)];
          setActiveQuiz(randomQuiz);
      }
    }
    setActiveMiniGame(null);
  };

  const handleQuizClose = (correct: boolean) => {
    if (lastCompletedLocation) {
        let pointsEarned = 100;
        let co2Reduced = 150;

        if (correct) {
            pointsEarned += 50; // Bonus for correct answer
            setGuideMessage(`Chính xác! Bạn thật am hiểu về năng lượng sạch. Thành phố nhận được thêm điểm thưởng!`);
        } else {
            setGuideMessage(`Không sao cả, chúng ta luôn có thể học hỏi thêm. Việc lắp đặt đã thành công!`);
        }
        
        setGreenPoints(prev => prev + pointsEarned);
        setCo2Level(prev => Math.max(0, prev - co2Reduced));

        setCityLocations(prevLocations =>
            prevLocations.map(loc =>
                loc.id === lastCompletedLocation.id
                    ? { ...loc, installedEnergy: lastCompletedLocation.allowedEnergy, level: 1 }
                    : loc
            )
        );
    }
    setActiveQuiz(null);
    setLastCompletedLocation(null);
  };

  const checkWinCondition = () => {
    const allInstalled = cityLocations.every(loc => loc.installedEnergy !== null);
    if (allInstalled) {
        setGuideMessage("Xin chúc mừng! Bạn đã biến nơi đây thành một Thành Phố Năng Lượng Xanh thực thụ! Cảm ơn bạn đã cứu lấy hành tinh!");
    }
  }

  useEffect(() => {
    checkWinCondition();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityLocations]);

  return (
    <main className="w-screen h-screen bg-blue-200 relative overflow-hidden">
      <StatusBar co2Level={co2Level} greenPoints={greenPoints} />
      <CityMap locations={cityLocations} onLocationClick={handleLocationClick} />
      <GuideCharacter message={guideMessage} />

      {activeMiniGame && (
        <MiniGameModal
          game={activeMiniGame}
          onClose={handleMiniGameClose}
          onComplete={handleMiniGameComplete}
        />
      )}

      {activeQuiz && (
          <QuizModal
            question={activeQuiz}
            onClose={handleQuizClose}
          />
      )}
    </main>
  );
};

export default App;
