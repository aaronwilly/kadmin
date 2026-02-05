class UtilService {

  static fullName(user) {
    if (user) {
      if (user.firstName) {
        return user.firstName + ' ' + user.lastName;
      }
      else if (user.username) {
        return user.username
      }
      else {
        return user.email
      }
    } else {

      return ''
    }

  }

  static getUUID(url) {

    // Regular expression to match the UUID pattern
    const uuidPattern = /([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/;

    // Extract the UUID
    const match = url.match(uuidPattern);

    // Check if a match was found and log the UUID
    if (match) {
      const uuid = match[0];
      return uuid;
    } else {
      return null
    }
  }

}

export default UtilService;
