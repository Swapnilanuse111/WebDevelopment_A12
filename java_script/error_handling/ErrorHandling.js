// error handling
function validateVotingAge(givenAge){
    if(givenAge>=18){
        console.log(`The Given Age ${givenAge} is eligible for voting.`);
    }
    else{
        throw new Error(`Age '${givenAge}' is not eligible.`);
    }
}
function checkVotingEligibility(givenAge){
    while(true){
        try{
            validateVotingAge(givenAge);
            break;
        }
        catch(errorMessage){
            givenAge=window.prompt("Re-enter Your Eligible Age")
        }
    }
}
checkVotingEligibility(window.prompt("Enter Your Age"));