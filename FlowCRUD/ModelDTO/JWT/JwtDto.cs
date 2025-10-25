namespace ModelDTO.JWT
{
    public class JwtDto
    {
        public class JwtSettings
        {
            public string? SecretKey { get; set; }
            public string? Issuer { get; set; }
            public string? Audience { get; set; }
            public int AccessTokenExpirationMinutes { get; set; }
        }

        public class JwtAccessResult
        {
            public string? AccessToken { get; set; }
            public DateTime AccessTokenExpiration { get; set; }
            public string? TokenType { get; set; }
            public bool IsSuccess { get; set; }
        }

    }

}
