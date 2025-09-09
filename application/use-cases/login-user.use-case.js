class LoginUserCase {
    constructor(userRepository, authService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }

    async execute(email, password) {
        // Buscar usuario por email
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new Error("User not found");
        }

        // Verificar contraseña
        const isPasswordValid = await this.authService.comparePassword(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid password");
        }

        // Generar token - pasar el objeto user completo o las propiedades necesarias
        const token = this.authService.generateToken(user);
        
        // Retornar usuario (sin password) y token
        return { 
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt
            }, 
            token 
        };
    }
}

export default LoginUserCase;