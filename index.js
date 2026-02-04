// let user = {
//     name: "John",
//     age: 30,
//
//     toString() {
//         return `{name: "${this.name}", age: ${this.age}}`;
//     }
// };
//
// console.log(user);

// let student = {
//     name: 'John',
//     age: 30,
//     isAdmin: false,
//     courses: ['html', 'css', 'js'],
//     spouse: null
// };
//
// let json = JSON.stringify(student);
//
// console.log(typeof json);
//
// console.log(json);

// let user = {
//     sayHi() {
//         console.log("Hello");
//     },
//     [Symbol("id")]: 123,
//     something: undefined
// };
//
// console.log( JSON.stringify(user) );

// let meetup = {
//     title: "Conference",
//     room: {
//         number: 23,
//         participants: ["john", "ann"]
//     }
// };
//
// console.log( JSON.stringify(meetup) );


// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: ["john", "ann"]
// };
//
// meetup.place = room;
// room.occupiedBy = meetup;
//
// JSON.stringify(meetup);

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, ['title', 'participants']) );

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']) );

// let room = {
//     number: 23
// };

// let meetup = {
//     title: "Conference",
//     participants: [{name: "John"}, {name: "Alice"}],
//     place: room
// };
//
// room.occupiedBy = meetup;
//
// console.log( JSON.stringify(meetup, function replacer(key, value) {
//     console(`${key}: ${value}`);
//     return (key == 'occupiedBy') ? undefined : value;
// }));

// let user = {
//     name: "John",
//     age: 25,
//     roles: {
//         isAdmin: false,
//         isEditor: true
//     }
// };
//
// console.log(JSON.stringify(user, null, 2));

// let room = {
//     number: 23
// };
//
// let meetup = {
//     title: "Conference",
//     date: new Date(Date.UTC(2017, 0, 1)),
//     room
// };
// console.log( JSON.stringify(meetup) );

// let room = {
//     number: 23,
//     toJSON() {
//         return this.number;
//     }
// };
//
// let meetup = {
//     title: "Conference",
//     room
// };
//
// console.log( JSON.stringify(room) );
//
// console.log( JSON.stringify(meetup) );

// let numbers = "[0, 1, 2, 3]";
//
// numbers = JSON.parse(numbers);
//
// console.log( numbers[1] );

// let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';
//
// let meetup = JSON.parse(str, function(key, value) {
//     if (key == 'date') return new Date(value);
//     return value;
// });
//
// console.log( meetup.date.getDate() );

// let schedule = `{
//   "meetups": [
//     {"title":"Conference","date":"2017-11-30T12:00:00.000Z"},
//     {"title":"Birthday","date":"2017-04-18T12:00:00.000Z"}
//   ]
// }`;
//
// schedule = JSON.parse(schedule, function(key, value) {
//     if (key == 'date') return new Date(value);
//     return value;
// });
//
// console.log( schedule.meetups[1].date.getDate() );

// Challenge 1
// let str = '{"id": 1, "product": "Laptop", "price": 1200}';
//
// let obj = JSON.parse(str);
// obj.discount = 20;
//
// const a = JSON.stringify(obj);
// console.log(a);

// Challenge 2:
// const userProfile ={
//     name:"Nika",
//     lastName: "Mgeladze",
//     id: 100
// }
//
// let str = JSON.stringify(userProfile);
//
// console.log(str.name);

// davaleba 2:
// const user = {
//     id: 1,
//     username: 'Nika',
//     email: 'Mgela@gmail.com'
// }
//
// let str = JSON.stringify(user, ['email', 'username']);
//
// console.log(str);


//movies
// {

//Title: "The Walking Dead",
// Year: "2010–2022",
// Rated: "TV-MA",
//Released: "31 Oct 2010",
//Runtime: "44 min",
//Genre: "Drama, Horror, Thriller",
//Director: "Frank Darabont",
//Actors: "Andrew Lincoln, Norman Reedus, Melissa McBride",
// Plot: "Sheriff's deputy Rick Grimes wakes up from a coma to find the world overrun by zombies.",
// Language: "English",
// Country: "United States",
//Awards: "Won 2 Primetime Emmys",
// Poster: "https://example.com/walking-dead-poster.jpg",
//imdbRating: "8.1",
//imdbVotes: "1,000,000+",
//Type: "series",
//totalSeasons: "11"
//};


//2. "მონაცემთა აღდგენა"
// const jstr = '{"status": "success", "data": {"count": 2, "users": [{"id": 1, "name": "დათო"}, {"id": 2, "name": "ლუკა"}]}}';
//
// const obj = JSON.parse(jstr);
// console.log(obj.data.users);
// obj.id = 3;
// obj.name = "nika";
//
// const jstr2 = JSON.stringify(obj);

//3. "კრიტიკული შეცდომა"
// const js = '{"name": ნიკა}';
// const obj = JSON.parse(js);

