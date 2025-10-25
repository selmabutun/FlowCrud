using System.Text;

namespace SecurityLayer.AesCryptology.Interfaces
{
	public interface IAesCryptoService
	{
		string EncryptString(string text,Encoding encoding = null);
		string DecryptString(string cipherText, Encoding encoding = null);
	}
}
