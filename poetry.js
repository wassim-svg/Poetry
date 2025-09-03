/**
 * Respond with the correct character, given the line of the
 */
export function frontDoorResponse(line) {
    return line[0];
  }
  
  /**
   * Format the password for the front-door, given the response
   */
  export function frontDoorPassword(word) {
    return word[0].toUpperCase() + word.slice(1).toLowerCase();
  }
  
  /**
   * Respond with the correct character, given the line of the
   */
  export function backDoorResponse(line) {
    line = line.trim();
    let lengthOfLine = line.length;
    return line[lengthOfLine - 1];
  }
  
  /**
   * Format the password for the back door, given the response
   */
  export function backDoorPassword(word) {
    return frontDoorPassword(word) + ", please";
  }