function removeWhiteSpaces(str) {
    return str.replace(/\s+/g," ").trim()
  }
  console.log(removeWhiteSpaces("   how   are you     ?"))