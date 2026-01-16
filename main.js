let users ={}

for(let i = 1; i <= 10; i++){
    num = i
    n = prompt('Введите имя')
    a = +prompt('Введите возраст')
    
    console.log('Пользователь- ' + num );
    console.log('Имя- ' + n);
    console.log('Возраст- ' + a);
    
    users[i] = {
            name: n,
            age: a
        }
        
        
    }
    console.log(users);
    
    




