using SecurityLayer.AesCryptology.Interfaces;
using Microsoft.Extensions.Configuration;
using System.Security.Cryptography;
using System.Text;

namespace SecurityLayer.AesCryptology.Concrete
{
	public class AesCryptoService : IAesCryptoService
	{
		private IConfiguration Configuration;
		public AesCryptoService(IConfiguration configuration)
		{
			Configuration = configuration;
		}
		public string DecryptString(string cipherText, Encoding encoding = null)
		{
			var secretKey = Configuration["AesSecretKey"];
			var iv = new byte[16];
			using var encryptor = Aes.Create();
			encryptor.Mode = CipherMode.CBC;
			encryptor.Key = Encoding.UTF8.GetBytes(secretKey);
			encryptor.IV = iv;

			using var memoryStream = new MemoryStream();
			using var aesEncryptor = encryptor.CreateDecryptor();

			var cryptoStream = new CryptoStream(memoryStream, aesEncryptor, CryptoStreamMode.Write);
			var plainText = string.Empty;

			var cipherBytes = Convert.FromBase64String(cipherText);
			cryptoStream.Write(cipherBytes, 0, cipherBytes.Length);
			cryptoStream.FlushFinalBlock();
			var plainBytes = memoryStream.ToArray();
			plainText = GetString(plainBytes, encoding ?? Encoding.UTF8);

			return plainText;
		}

		public string EncryptString(string text, Encoding encoding = null)
		{
			var secretKey = Configuration["AesSecretKey"];
			var iv = new byte[16];
			using var encryptor = Aes.Create();
			encryptor.Mode = CipherMode.CBC;
			encryptor.Key = Encoding.UTF8.GetBytes(secretKey);
			encryptor.IV = iv;

			using var memoryStream = new MemoryStream();
			using var aesEncryptor = encryptor.CreateEncryptor();

			using var cryptoStream = new CryptoStream(memoryStream, aesEncryptor, CryptoStreamMode.Write);
			var plainBytes = GetBytes(text, encoding);
			cryptoStream.Write(plainBytes, 0, plainBytes.Length);
			cryptoStream.FlushFinalBlock();
			var cipherBytes = memoryStream.ToArray();

			return Convert.ToBase64String(cipherBytes, 0, cipherBytes.Length);
		}
		private string GetString(byte[] bytes, Encoding encoding) => encoding.GetString(bytes, 0, bytes.Length);
		private byte[] GetBytes(string text, Encoding encoding) => encoding.GetBytes(text);

	}
}
