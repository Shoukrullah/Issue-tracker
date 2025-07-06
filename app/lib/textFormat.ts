function toTextFormat(text:string) {
    const myText = text.split(' ');
   const newFormat =  myText.map(text=> {
       return  text.charAt(0).toUpperCase() + text.slice(1)
        
    });
    return newFormat.join(' ')
}

export default toTextFormat