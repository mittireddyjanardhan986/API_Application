using JWTApplication1.Models;

namespace JWTApplication1.Services
{
    public interface ITokenGenerate
    {
        string GenerateToken(User user);
    }
}
