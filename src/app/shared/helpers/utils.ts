export const isEmpty = (data: any) => {
    if (data === null) {
        return true;
    }
    if (Array.isArray(data)) {
        return data.length === 0;
    } else if (typeof data === 'object') {
        return Object.keys(data).length === 0;
    } else if (data === undefined) {
        return true;
    } else if (typeof data === 'string') {
        return data.length === 0;
    } else {
        return !!data;
    }
};

export const passwordRegex = RegExp(/^.*(?=.{8,})(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*]).*$/);

export const replaceSpecialCharacters = (value: string) => {
    const regex = /[!@$%^&*()_+=/`~"'?{}|]/g;
    return value.replaceAll(' ', '-').replace(regex, "");
}

export function flattenObject(obj: { [key: string]: any }, parentKey = ''): { [key: string]: any } {
    let result: { [key: string]: any } = {};

    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            const newKey = parentKey ? `${parentKey}.${key}` : key;

            if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && obj[key] !== null) {
                const nestedObj = flattenObject(obj[key], newKey);
                result = { ...result, ...nestedObj };
            } else {
                result[newKey] = obj[key];
            }
        }
    }

    return result;
}




export const DATE_FORMATS = {
    parse: {
        dateInput: 'LL',
    },
    display: {
        dateInput: 'LL',
        monthYearLabel: 'DD/MM/YYYY',
        dateA11yLabel: 'LL',
        monthYearA11yLabel: 'DD/MM/YYYY',
    },
};