function destroyer(arr, ...toRemove) {
    let newArray = arr.slice();
    //console.log(`array = ${newArray}`);
    for(let i = 0; i < toRemove.length; i++) {
        newArray = newArray.filter(element => element !== toRemove[i]);
        //console.log(newArray);
    }
    return newArray;
}

console.log(destroyer([1, 2, 3, 1, 2, 3], 2, 3));
console.log(destroyer([1, 2, 3, 5, 1, 2, 3], 2, 3));
console.log(destroyer([3, 5, 1, 2, 2], 2, 3, 5));
console.log(destroyer([2, 3, 2, 3], 2, 3));
console.log(destroyer(["tree", "hamburger", 53], "tree", 53));
console.log(destroyer( ["possum", "trollo", 12, "safari", "hotdog", 92, 65, "grandma", "bugati", "trojan", "yacht"], "yacht", "possum", "trollo", "safari", "hotdog", "grandma", "bugati", "trojan" ));
