using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JWTApplication1.Models;
using JWTApplication1.Services;
using JWTApplication1.Data;
using JWTApplication1.DTOs;
using Org.BouncyCastle.Crypto.Generators;
using Microsoft.AspNetCore.Authorization;

[ApiController]
[Route("api/[controller]")]
public class TokenController : ControllerBase
{
    private readonly UserDbContext _con;
    private readonly ITokenGenerate _tokenService;

    public TokenController(UserDbContext con, ITokenGenerate tokenService)
    {
        _con = con;
        _tokenService = tokenService;
    }

    [HttpPost("register")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Register(RegisterUserDTO dto)
    {
        if (await _con.users.AnyAsync(u => u.Email == dto.Email))
            return BadRequest("Email already exists.");

        var user = new User
        {
            UserName = dto.username,
            Email = dto.Email,
            // Hash the password
            password = dto.Password,
            Role = dto.Role ?? "User"
        };

        _con.users.Add(user);
        await _con.SaveChangesAsync();
        return Ok(new { message = "User created" });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginUserDTO dto)
    {
        var user = await _con.users.FirstOrDefaultAsync(u => u.Email == dto.email);
        if (user == null) return Unauthorized("Invalid credentials");

        // Verify hashed password
        if (!dto.password.Equals(user.password))
            return Unauthorized("Invalid credentials");

        var token = _tokenService.GenerateToken(user);
        var Role = user.Role;
        return Ok(new
        {
            token,
            Role,
            user1 = new User
            {
                UserId = user.UserId,
                UserName = user.UserName,
                password = user.password,
                Email = user.password,
                Role = user.Role
            }
        });
    }
}
