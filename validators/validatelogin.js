export function checkEmptyFields(user) {
  if (!user.username || !user.password) {
    return false;
  }
  return true;
}
