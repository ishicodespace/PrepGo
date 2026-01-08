export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const getInitials = ({ title })=> {
    if (!title) return "";
    const words = title.trim().split(" ");
    let initials = "";
    for (let i = 0; i < Math.min(2, words.length); i++) {
        initials += words[i][0].toUpperCase();
    }   
    return initials;
}