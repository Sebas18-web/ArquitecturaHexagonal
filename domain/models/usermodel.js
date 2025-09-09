class User {
    constructor(id, name, email, password, createdAt = new Date()) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.createdAt = createdAt;
    }

    validate() {
        const errors = [];
        
        // Validar email
        if (!this.email) {
            errors.push("Email is required");
        } else if (!this.isValidEmail(this.email)) {
            errors.push("Email format is invalid");
        }
        
        // Validar password
        if (!this.password) {
            errors.push("Password is required");
        } else if (this.password.length < 6) {
            errors.push("Password must be at least 6 characters long");
        }
        
        // Validar name
        if (!this.name || this.name.trim().length === 0) {
            errors.push("Name is required");
        }
        
        if (errors.length > 0) {
            throw new Error(errors.join(", "));
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            createdAt: this.createdAt
            // Note: password is intentionally excluded
        };
    }

    // Método estático para crear usuario desde datos crudos
    static createFromObject(data) {
        return new User(
            data.id,
            data.name,
            data.email,
            data.password,
            data.createdAt
        );
    }
}

export default User;