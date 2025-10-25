using SecurityLayer.Sha256Cryptology.Interfaces;
using System.Security.Cryptography;
using System.Text;

namespace SecurityLayer.Sha256Cryptology.Concrete
{
	public class Sha256CryptoService : ISha256CryptoService
	{
		public string EncryptString(string input)
		{
			using SHA256 sha256 = SHA256.Create();
			byte[] inputBytes = Encoding.UTF8.GetBytes(input);
			byte[] hashBytes = sha256.ComputeHash(inputBytes);
			return BitConverter.ToString(hashBytes).Replace("-", "").ToLower();
		}
	}
}
