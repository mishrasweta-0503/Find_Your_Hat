const prompt = require('prompt-sync')({sigint: true});

//creating the grid
const field = [['*','?','O'],['?', 'O', '?'],['?', '?', '^']]
function grid(){
    for(let i = 0; i < field.length; i++){
        const row = field[i].join(' ')
        console.log(row)
    }
}
//grid()

//setting the player's initial position
let playerRow = 0;
let playerCol = 0;
let nextRow;
let nextCol;
const allowedLettersRegex = /^[udlr]$/i; //matches exactly one character while entering the prompt

function move(){
    grid();
    console.log('Current position: ',playerRow,playerCol)
    while(true){
        let direction = prompt('Enter direction (U/D/L/R): ').toUpperCase()
        if(!allowedLettersRegex.test(direction)){
            console.log('Invalid Input')
        }

        if(direction === 'U'){
            nextRow = playerRow - 1
            if (nextRow < 0){
                console.log('Sorry you are out of the field.')
                break
            } else{
                playerRow = nextRow
                if(field[playerRow][playerCol] === 'O'){
                    console.log('Sorry you fell down a hole')
                    break
                }
                if(field[playerRow][playerCol] === '^'){
                    console.log('You found your hat!')
                    break
                }
                if(field[playerRow][playerCol] === '?'){
                    field[playerRow][playerCol] = '*';
                    grid();
                    
                }
                console.log('Current player position: ', playerRow,playerCol)
            }
        }if(direction === 'D'){
            nextRow = playerRow + 1
            if (nextRow >= field.length){
                console.log('Sorry you are out of the field.')
                break
            } else{
                playerRow = nextRow
                if(field[playerRow][playerCol] === 'O'){
                    console.log('Sorry you fell down a hole')
                    break
                }
                if(field[playerRow][playerCol] === '^'){
                    console.log('You found your hat!')
                    break
                }
                if(field[playerRow][playerCol] === '?'){
                    field[playerRow][playerCol] = '*';
                    grid();
                }
                console.log('Current player position: ', playerRow,playerCol)
            }
        }if(direction === 'L'){
            nextCol = playerCol - 1
            if (nextCol < 0){
                console.log('Sorry you are out of the field.')
                break
            } else{
                playerCol = nextCol
                if(field[playerRow][playerCol] === 'O'){
                    console.log('Sorry you fell down a hole')
                    break
                }
                if(field[playerRow][playerCol] === '^'){
                    console.log('You found your hat!')
                    break
                }
                if(field[playerRow][playerCol] === '?'){
                    field[playerRow][playerCol] = '*';
                    grid();
                }
                console.log('Current player position: ', playerRow,playerCol)
            }
        }if(direction === 'R'){
            nextCol = playerCol + 1
            if (nextCol >= field[0].length){
                console.log('Sorry you are out of the field.')
                break
            } else{
                playerCol = nextCol
                if(field[playerRow][playerCol] === 'O'){
                    console.log('Sorry you fell down a hole')
                    break
                }
                if(field[playerRow][playerCol] === '^'){
                    console.log('You found your hat!')
                    break
                }
                if(field[playerRow][playerCol] === '?'){
                    field[playerRow][playerCol] = '*';
                    grid();
                }
                console.log('Current player position: ', playerRow,playerCol)
            }
        }
    }
}

move()
