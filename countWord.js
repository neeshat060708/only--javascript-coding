/*function countWord(sentence) {
    if (!sentence.trim()) return 0;
    return sentence.trim().split(/\s+/).length;
    
}*/

var countWord = function(s) {
    return s.trim().split(/\s+/).length
    
};
console.log(countWord(" how are you?"))