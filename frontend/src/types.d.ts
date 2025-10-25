export interface RegisterMutation {
    username: string;
    password: string;
    displayName: string;
    avatar?: string;
}

export interface LoginMutation {
    username: string;
    password: string;
}

export interface User {
    _id: string;
    username: string;
    token: string;
    displayName: string;
    avatar: string;
}

export interface Recipe {
    _id: string;
    user: {
        _id: string;
        username: string;
        displayName: string;
        avatar: string;
    };
    title: string;
    recipe: string;
    image: string;
    createdAt: string;
}

export interface Comment {
    _id: string;
    recipe: string;
    user: {
        _id: string;
        displayName: string;
        avatar: string;
    };
    text: string;
    createdAt: string;
}

export interface ValidationError {
    errors: {
        [key: string]: {
            message: string;
            name: string;
        },
        message: string;
        name: string;
        _message: string;
    }
}

export interface GlobalError {
    error: string
}