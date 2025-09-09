class AuthController {
    constructor(registerUserUseCase, loginUserUseCase) {
        this.registerUserUseCase = registerUserUseCase;
        this.loginUserUseCase = loginUserUseCase;
    }

    async register(req, res, next) {
        try {
            const user = await this.registerUserUseCase.execute(req.body);
            res.status(201).json({ 
                success: true, 
                message: "User registered successfully",
                user 
            });
        } catch (err) {
            // Enviar error como respuesta JSON en lugar de solo console.log
            res.status(400).json({ 
                success: false, 
                message: err.message 
            });
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            
            if (!email || !password) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Email and password are required" 
                });
            }

            const result = await this.loginUserUseCase.execute(email, password);
            res.json({ 
                success: true, 
                message: "Login successful",
                user: result.user,
                token: result.token
            });
        } catch (err) {
            // Enviar error como respuesta JSON
            res.status(401).json({ 
                success: false, 
                message: err.message 
            });
        }
    }
}

export default AuthController;