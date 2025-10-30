export class StringHelper {
  public static isValidString(value: any): boolean {
    if (
      value != null &&
      value != undefined &&
      value != 'undefined' &&
      value.toString().length > 0
    ) {
      return true;
    } else {
      return false;
    }
  }

  public static toTitleCase(str: string) {
    if (str.length > 0) {
      return str
        .toLowerCase()
        .split(' ')
        .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
        .join(' ');
    }

    return;
  }
}
