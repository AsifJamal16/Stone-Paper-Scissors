function play(turn1){

    let choices=['stone','paper','scissors'];
    let turn2=choices[Math.floor(Math.random()*3)];

    let ans=winner(turn1,turn2);

    document.getElementById('result').innerHTML=
        'you chose : '+turn1+'<br>'+
        'computer chose : '+turn2+'<br><br>'+
        '<b>'+ans+'</b>';
}

function winner(turn1,turn2){

    if(turn1=='stone'){
        if(turn2=='stone'){
            return 'draw';
        }
        else if(turn2=='paper'){
            return 'computer won';
        }
        else if(turn2=='scissors'){
            return 'you won';
        }
    }

    else if(turn1=='paper'){
        if(turn2=='stone'){
            return 'you won';
        }
        else if(turn2=='paper'){
            return 'draw';
        }
        else if(turn2=='scissors'){
            return 'computer won';
        }
    }

    else if(turn1=='scissors'){
        if(turn2=='stone'){
            return 'computer won';
        }
        else if(turn2=='paper'){
            return 'you won';
        }
        else if(turn2=='scissors'){
            return 'draw';
        }
    }
}
