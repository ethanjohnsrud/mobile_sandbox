/***** NO DEPENDENCIES - Define all types locally *****/

export const SUPPORTED_IMAGE_EXTENSION_LIST = ['png', 'jpg', 'jpeg'];  //Sync with AWS settings


/*************
 * UTILITIES *
 *************/

//Capitalizes Each Word
export const makeDisplayText = (text:string = ''):string => String(text ?? '')
    .replace(/([a-z])([A-Z][a-z])/g, '$1 $2') //camelCase & ALL_CAPS
    .replace(/[_\s]+/g, ' ') //Underscores
    .trim().split(' ').map(s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()).join(' ');

export const makeDisplayList = (list:string[]):string[] => list.map(value => makeDisplayText(value));

export const makeAbbreviatedText = (text:string = '', { keepFirstWord = false, keepLastWord = false, separator = '. ', minWordLength = 1, maxInitials = undefined }: {
                                                        keepFirstWord?:boolean, keepLastWord?:boolean, separator?:string, minWordLength?:number, maxInitials?:number} = {}):string =>
  makeDisplayText(text).split(' ')
    .filter(w => w.length >= minWordLength)
    .map((w, i, a) =>
      (keepFirstWord && i === 0) || (keepLastWord && i === a.length - 1)
        ? w: w.charAt(0).toUpperCase()
    )
    .slice(0, maxInitials ?? Number.MAX_VALUE).join(separator) + (separator.includes('.') ? '.' : '');
    
