using JWTApplication1.Models;
using Microsoft.EntityFrameworkCore;

namespace JWTApplication1.Data
{
    public class UserDbContext:DbContext
    {
        public UserDbContext(DbContextOptions<UserDbContext> options) : base(options) { }
        public DbSet<User> users { get; set; }
    }
}
