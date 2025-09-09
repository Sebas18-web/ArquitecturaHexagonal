class RegisterUserUseCase {
    constructor(userRepository, authService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }

    async execute(userData) {
        // Verificar si el usuario ya existe
        const existingUser = await this.userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error("Email already in use");
        }

        // Hashear la contraseña
        const hashedPassword = await this.authService.hashPassword(userData.password);
        
        // Crear el usuario con la contraseña hasheada
        const user = await this.userRepository.create({
            ...userData,
            password: hashedPassword
        });

        // Retornar el usuario creado (sin la contraseña en claro)
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        };
    }
}

export default RegisterUserUseCase;