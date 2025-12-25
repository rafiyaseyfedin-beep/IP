function emotions(feeling, action) {
    return action(feeling);
}

function myfun() {
    return emotions("happy", function(mood) {
        return "I am feeling " + mood;
    });
}

// Call the function
console.log(myfun());