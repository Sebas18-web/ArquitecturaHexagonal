function CreateAuthMiddleware(authService, userRepository) {
    return async (req, res, next) => {
        try {
            // Verificar que existe el header de autorización
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                return res.status(401).json({ success: false, message: 'No token provided' });
            }

            // Extraer el token (eliminar 'Bearer ' si está presente)
            const token = authHeader.replace('Bearer ', '');
            
            // Verificar el token
            const decoded = authService.verifyToken(token);
            
            // Buscar el usuario en el repositorio
            const user = await userRepository.findById(decoded.userId || decoded.userId);
            
            if (!user) {
                return res.status(401).json({ success: false, message: 'User not found' });
            }
            
            // Adjuntar usuario a la request
            req.user = user;
            next();
        } catch (error) {
            console.error('Auth middleware error:', error);
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }
    };
}

export default CreateAuthMiddleware;