var arrayOfQuotes=[
    { quote :"Happiness is not by chance, but by choice.",
      author :"Jim Rohn"
    },
    { quote :"Do what you can, with what you have, where you are.",
      author :"Winston Churchill"
    },
    { quote :"Success is not final, failure is not fatal: It is the courage to continue that counts",
      author :"Oprah Winfrey"
    },
    { quote :"In the middle of every difficulty lies opportunity.",
      author :"Albert Einstein"
    },
    { quote : "Do what you can, with what you have, where you are.",
      author :"Theodore Roosevelt"
    },
    { quote :"Happiness is not something ready made. It comes from your own actions.",
      author :"Dalai Lama"
    },
    { quote :"Act as if what you do makes a difference. It does.",
      author :"Zig Ziglar"
    },
    { quote :"What you get by achieving your goals is not as important as what you become by achieving your goals",
      author :"Leonardo da Vinci"
    },
    { quote :"It always seems impossible until it’s done.",
      author :"Nelson Mandela"
    },
    { quote :"Don’t let the fear of losing be greater than the excitement of winning.",
      author :"Robert Kiyosaki"
    }
]




let lastIndex = -1;

function showQuote() {
    let random = Math.floor(Math.random() * arrayOfQuotes.length);

    
    if (random === lastIndex) {
        random = (random + 1) % arrayOfQuotes.length;
    }

   
    document.getElementById('quoteOutput').textContent = `"${arrayOfQuotes[random].quote}"`;
    document.getElementById('authorOutput').textContent = `--${arrayOfQuotes[random].author}`;


    lastIndex = random;
}



