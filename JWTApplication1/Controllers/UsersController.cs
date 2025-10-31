using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using JWTApplication1.Data;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly UserDbContext _context;
    public UsersController(UserDbContext context) { _context = context; }

    // Any authenticated user
    [HttpGet]
    [Authorize]
    public async Task<IActionResult> GetAll()
    {
        var users = await _context.users.Select(u => new { u.UserId, u.UserName, u.Email, u.Role }).ToListAsync();
        return Ok(users);
    }

    // Role-based: only Admin
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var user = await _context.users.FindAsync(id);
        if (user == null) return NotFound();
        _context.users.Remove(user);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    // Get current user info from claims
    [HttpGet("me")]
    [Authorize]
    public IActionResult Me()
    {
        var name = User.FindFirstValue(JwtRegisteredClaimNames.NameId) ?? User.Identity?.Name;
        var email = User.FindFirstValue(JwtRegisteredClaimNames.Email);
        var role = User.FindFirstValue(ClaimTypes.Role);
        return Ok(new { name, email, role });
    }
}
