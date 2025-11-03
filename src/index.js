// Task №1
const bookData = {
  book: {
    name: "Маленький принц",
    author: "Антуан де Сент-Екзюпері",
    year: 1943,
    genre: "Казка, філософська притча",
  },
};

const bookJSON = JSON.stringify(bookData);
const parsedBook = JSON.parse(bookJSON);
console.log(parsedBook);


// Task №2
const nameInput = document.querySelector(".userName");
const ageInput = document.querySelector(".userAge");
const saveBtn = document.querySelector(".saveUser");

saveBtn.addEventListener("click", () => {
  const userName = nameInput.value;
  const userAge = ageInput.value;

  const user = {
    name: userName,
    age: userAge,
  };

  const userJSON = JSON.stringify(user);
  const parsedUser = JSON.parse(userJSON);
  console.log(parsedUser);
});


// Task №3
const studentsData = {
  students: [
    {
      name: "Катерина",
      surname: "Кравчук",
      birth: 2007,
      group: "A2",
      marks: {
        math: 11,
        physics: 9,
        IT: 12,
        english: 10,
        biology: 8,
      },
    },
    {
      name: "Олег",
      surname: "Коваленко",
      birth: 2008,
      group: "A1",
      marks: {
        math: 12,
        physics: 11,
        IT: 10,
        english: 12,
        biology: 10,
      },
    },
    {
      name: "Анастасія",
      surname: "Романенко",
      birth: 2006,
      group: "A2",
      marks: {
        math: 10,
        physics: 12,
        IT: 11,
        english: 9,
        biology: 9,
      },
    },
  ],
};

function getStudentsObject() {
  const studentsJSON = JSON.stringify(studentsData);
  const parsedStudents = JSON.parse(studentsJSON);
  return parsedStudents;
}

console.log(getStudentsObject());


// Task №4
const dishesData = {
  dishes: [
    {
      name: "Севан",
      description: "Салат із морепродуктів",
      price: 288,
      ingredients: [
        "сьомга відварена",
        "кальмари",
        "мідії",
        "томати свіжі",
        "болгарський перець",
        "винна заправка",
      ],
    },
    {
      name: "Салат з яловичиною та соусом барбекю",
      description: "М'ясний салат",
      price: 258,
      ingredients: [
        "мікс салату",
        "смажена яловичина",
        "томати чері",
        "сир пармезан",
        "соус барбекю",
      ],
    },
  ],
};

const dishesJSON = JSON.stringify(dishesData);
const parsedDishes = JSON.parse(dishesJSON);
console.log(parsedDishes);


// Task №5
const filmsData = {
  films: [
    {
      назва: "Аватар",
      рік: 2009,
      режисер: "Джеймс Камерон",
      жанр: "Фантастика",
      актори: ["Сем Вортінгтон", "Зої Салдана"],
    },
    {
      назва: "Форест Ґамп",
      рік: 1994,
      режисер: "Роберт Земекіс",
      жанр: "Драма",
      актори: ["Том Генкс", "Робін Райт"],
    },
    {
      назва: "Король Лев",
      рік: 1994,
      режисер: "Роджер Аллерс",
      жанр: "Мультфільм",
      актори: ["Метью Бродерік", "Джеймс Ерл Джонс"],
    },
    {
      назва: "Шерлок Холмс",
      рік: 2009,
      режисер: "Ґай Річі",
      жанр: "Детектив",
      актори: ["Роберт Дауні-молодший", "Джуд Лоу"],
    },
  ],
};

const filmsJSON = JSON.stringify(filmsData);
console.log(filmsJSON);

const parsedFilms = JSON.parse(filmsJSON);
console.log(parsedFilms);
