import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Linking
} from 'react-native';

export default function App() {
  const [income, setIncome] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // Обычные фразы (когда Илон богаче)
  const funnyQuotes = [
    "Ты заработал $100? Я купил Twitter за это время 🚀",
    "Неплохо! Мне как раз на кофе хватит... на один день ☕",
    "Продолжай в том же духе! Лет через 500 догонишь 💪",
    "Я зарабатываю эту сумму, пока ты читаешь это сообщение ⚡",
    "Неплохо для начала! Теперь повтори это 150,000 раз 💰",
    "Твой доход: $100. Мой доход за секунду: $3,000 📈",
    "Хорошая попытка! Но я только что купил ещё одну ракету 🚀",
    "Пока ты считал эти деньги, я купил остров 🏝️",
    "С таким доходом ты на Марсе будешь где-то в 2547 году 🔴",
    "Мой портфель акций тяжелее твоего кошелька 📊",
  ];

  // Фразы для сверхбогатых (когда пользователь богаче Илона)
  const richQuotes = [
    "Поздравляю! Вы официально богаче Илона Маска! 🎉",
    "Интересно, что теперь Илон работает на вас 👔",
    "Илон только что добавился к вам в LinkedIn 💼",
    "Ваш портфель акций тяжелее МКС 🛰️",
    "Вы могли бы решить проблему голода на планете... три раза 🍽️",
    "Поздравляю! Вы теперь главный спонсор космических программ 🚀",
    "Вы могли бы купить Twitter, Facebook и Instagram... и ещё останется на кофе ☕",
    "Илон только что подписался на вас в Instagram 📱",
    "С таким состоянием можно построить город на Луне 🌙",
    "Вы богаче Илона! Теперь ваша очередь покупать социальные сети 📱",
    "Поздравляю! Вы теперь самый богатый человек в истории человечества 👑",
  ];

  const muskImages = [
    'https://avatars.mds.yandex.net/i?id=664af12caab30524260cf321c20d57a46620d5e0-8392048-images-thumbs&n=13',
    'https://icdn.lenta.ru/images/2023/09/15/17/20230915175028742/square_1280_5f036b4299b62d6234fcb7ac88075144.jpg',
    'https://s0.rbk.ru/v6_top_pics/media/img/1/39/756225656143391.jpg',
    'https://n1s2.hsmedia.ru/5d/f2/7b/5df27bdf13dc7c0072c0cf492a0172e9/728x500_1_79533160c9f213a98aad6d8d48ac5ed7@2000x1374_0xac120003_6071699671606717826.jpg.webp',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi0LMeOs4MlzkrDn0uEk2MfkTWhmWdE0gv6jnBGGqnIQ&s=10',
    'https://cdnn21.img.ria.ru/images/07e6/0b/02/1828758497_696:0:2744:2048_1920x0_80_0_0_25054ea31f76e74f1ae10fad6234b79a.jpg',
    'https://img2.fedpress.ru/thumbs/800/2021/11/2598/f6e81527776c0a2a158459992ed132ef.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmMdB5fhMtEyMwCY8C4sB3FEkzbB965yQfGwuGoiYymw&s=10',
    'https://cdn.forbes.ru/forbes-static/new/2024/12/GettyImages-2147787483-copy-674de4b3785e6.jpg'
  ];

  const ELON_NET_WORTH = 1_400_000_000_000; // 1.4 триллиона

const calculateDifference = (userIncome, currencyType) => {
    const userIncomeUSD = currencyType === 'RUB' ? userIncome / 90 : userIncome;
    const remaining = ELON_NET_WORTH - userIncomeUSD;
    const isRicher = userIncomeUSD > ELON_NET_WORTH;
    
    // Процент от состояния Илона
    const percentage = (userIncomeUSD / ELON_NET_WORTH) * 100;
    
    // Разница для отображения
    const displayRemaining = isRicher 
      ? userIncomeUSD - ELON_NET_WORTH 
      : ELON_NET_WORTH - userIncomeUSD;
    
    // Во сколько раз один богаче другого
    const timesMore = isRicher 
      ? (userIncomeUSD > 0 ? userIncomeUSD / ELON_NET_WORTH : 0)
      : (userIncomeUSD > 0 ? ELON_NET_WORTH / userIncomeUSD : 0);
    
    const yearsNeeded = userIncomeUSD > 0 ? remaining / userIncomeUSD : 0;
    
    return {
      remaining: displayRemaining,
      yearsNeeded: yearsNeeded > 0 ? yearsNeeded : 0,
      timesMore: timesMore,
      percentage: percentage,
      isRicher: isRicher
    };
};

const formatPercentage = (percentage) => {
  if (percentage >= 100) {
    return percentage.toFixed(1) + '%';
  }
  if (percentage >= 1) {
    return percentage.toFixed(2) + '%';
  }
  if (percentage >= 0.01) {
    return percentage.toFixed(4) + '%';
  }
  if (percentage >= 0.0001) {
    return percentage.toFixed(6) + '%';
  }
  if (percentage > 0) {
    return '< 0.0001%';
  }
  return '0%';
};

  const handleCompare = () => {
    const value = parseFloat(income);
    if (isNaN(value) || value <= 0) {
      Alert.alert('Ошибка', 'Введите корректную сумму');
      return;
    }

    const calc = calculateDifference(value, currency);

    // Выбираем фразы в зависимости от результата
    const quotesArray = calc.isRicher ? richQuotes : funnyQuotes;
    const randomQuote = quotesArray[Math.floor(Math.random() * quotesArray.length)];
    const randomImage = muskImages[Math.floor(Math.random() * muskImages.length)];

    setResult({
      ...calc,
      quote: randomQuote,
      image: randomImage
    });
    setShowResult(true);
  };

  const formatNumber = (num) => {
    if (num >= 1e12) return '$' + (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return '$' + (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return '$' + (num / 1e6).toFixed(2) + 'M';

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Elon Meter</Text>
        <Text style={styles.subtitle}>Насколько ты Илон Маск?</Text>

        <TextInput
          style={styles.input}
          placeholder="Введите сумму..."
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={income}
          onChangeText={setIncome}
        />

        <View style={styles.currencyContainer}>
          <TouchableOpacity
            style={[styles.currencyBtn, currency === 'USD' && styles.currencyBtnActive]}
            onPress={() => setCurrency('USD')}
          >
            <Text style={[styles.currencyText, currency === 'USD' && styles.currencyTextActive]}>
              USD $
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.currencyBtn, currency === 'RUB' && styles.currencyBtnActive]}
            onPress={() => setCurrency('RUB')}
          >
            <Text style={[styles.currencyText, currency === 'RUB' && styles.currencyTextActive]}>
              RUB ₽
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleCompare}>
          <Text style={styles.buttonText}>Сравнить</Text>
        </TouchableOpacity>

        {showResult && result && (
  <View style={styles.resultContainer}>
    <Image 
      source={{ uri: result.image }} 
      style={styles.muskImage}
    />
    
    <Text style={styles.quote}>"{result.quote}"</Text>
    
    {/* Процент "Илон Маск" */}
    <View style={styles.percentageContainer}>
      <Text style={styles.percentageLabel}>
        {result.isRicher ? 'Вы на' : 'Ты на'}
      </Text>
      <Text style={styles.percentageValue}>
        {formatPercentage(result.percentage)}
      </Text>
      <Text style={styles.percentageLabel}>
        {result.isRicher ? 'больше, чем Илон Маск' : 'Илон Маск'}
      </Text>
      
      {/* Прогресс-бар */}
      <View style={styles.progressBarContainer}>
        <View style={[
          styles.progressBarFill, 
          { width: result.isRicher ? '100%' : Math.max(0.5, Math.min(100, result.percentage)) + '%' }
        ]} />
      </View>
    </View>
    
    <View style={styles.statsContainer}>
      {result.isRicher ? (
        <>
          <Text style={styles.richTitle}>🎉 Вы богаче Илона Маска!</Text>
          <Text style={styles.statLabel}>Ваше состояние больше на:</Text>
          <Text style={styles.statValue}>{formatNumber(Math.abs(result.remaining))}</Text>
          
          <Text style={styles.statLabel}>Вы богаче в {result.timesMore.toFixed(2)} раз</Text>
        </>
      ) : (
        <>
          <Text style={styles.statLabel}>Тебе нужно заработать ещё:</Text>
          <Text style={styles.statValue}>{formatNumber(result.remaining)}</Text>
          
          <Text style={styles.statLabel}>При твоём доходе это займёт:</Text>
          <Text style={styles.statValue}>
            {result.yearsNeeded >= 1000 ? 'БОЛЬШЕ 1000' : result.yearsNeeded.toFixed(1)} лет
          </Text>
          
          <Text style={styles.statLabel}>
            Илон богаче в {result.timesMore >= 1000000 ? 'БОЛЬШЕ 1,000,000' : result.timesMore.toFixed(0)} раз
          </Text>
        </>
      )}
    </View>

    <TouchableOpacity 
      style={styles.resetButton}
      onPress={() => {
        setShowResult(false);
        setIncome('');
      }}
    >
      <Text style={styles.resetButtonText}>Попробовать ещё</Text>
    </TouchableOpacity>
  </View>
)}

      </View>
      <Text style={styles.disclaimer}>
        Неофициальное приложение. Не связано с Elon Musk, Tesla, SpaceX или X Corp.
        Все данные носят развлекательный характер.
      </Text>
      <TouchableOpacity onPress={() => Linking.openURL('https://angelainaishvili.github.io/musk-meter-privacy/')}>
    <Text style={styles.privacyLink}>
      Политика конфиденциальности
    </Text>
  </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: '300',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '300',
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 20,
    fontSize: 24,
    color: '#000000',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  currencyContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  currencyBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  currencyBtnActive: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  currencyText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  currencyTextActive: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#000000',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
  resultContainer: {
    marginTop: 40,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 40,
  },
  muskImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 24,
    backgroundColor: '#F5F5F5',
  },
  quote: {
    fontSize: 18,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 26,
    fontStyle: 'italic',
    paddingHorizontal: 16,
  },
  statsContainer: {
    width: '100%',
    backgroundColor: '#FAFAFA',
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
  },
  richTitle: {
    fontSize: 24,
    color: '#000000',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 24,
  },
  statLabel: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 8,
    fontWeight: '400',
  },
  statValue: {
    fontSize: 28,
    color: '#000000',
    fontWeight: '300',
    marginBottom: 24,
  },
  resetButton: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
  marginTop: 40,
  marginBottom: 20,
  alignItems: 'center',
  paddingHorizontal: 20,
},
disclaimer: {
  fontSize: 11,
  color: '#999999',
  textAlign: 'center',
  marginBottom: 12,
  lineHeight: 16,
},
privacyLink: {
  fontSize: 12,
  color: '#666666',
  textDecorationLine: 'underline',
  textAlign: 'center',
},
percentageContainer: {
  width: '100%',
  backgroundColor: '#3a3333',
  padding: 32,
  borderRadius: 16,
  marginBottom: 24,
  alignItems: 'center',
},
percentageLabel: {
  fontSize: 14,
  color: '#f9f5f5',
  marginBottom: 4,
  fontWeight: '400',
  textTransform: 'uppercase',
  letterSpacing: 1,
},
percentageValue: {
  fontSize: 48,
  color: '#FFFFFF',
  fontWeight: '300',
  marginBottom: 4,
  textAlign: 'center',
},
progressBarContainer: {
  width: '100%',
  height: 4,
  backgroundColor: '#333333',
  borderRadius: 2,
  marginTop: 20,
  overflow: 'hidden',
},
progressBarFill: {
  height: '100%',
  backgroundColor: '#FFFFFF',
  borderRadius: 2,
},
});