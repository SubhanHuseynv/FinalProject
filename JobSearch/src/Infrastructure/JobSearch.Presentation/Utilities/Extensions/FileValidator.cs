using JobSearch.Persistence.Utilities.Enums;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Utilities.Extensions
{
    internal static class FileValidator
    {
        public static bool FileValidateType(this IFormFile file, string type)
        {
            if (file.ContentType.Contains(type)) return true;

            return false;
        }

        public static bool FileValidateSize(this IFormFile file, int size, FileSize sizeType)
        {
            switch (sizeType)
            {
                case FileSize.KB:
                    return file.Length <= size * 1024;
                case FileSize.MB:
                    return file.Length <= size * 1024 * 1024;
                case FileSize.GB:
                    return file.Length <= size * 1024 * 1024 * 1024;
            }
            return false;
        }

        public static async Task<string> CreateFileAsync(this IFormFile file, params string[] root)
        {
            string FileName = string.Concat(Guid.NewGuid(), Path.GetExtension(file.FileName));

            string path = _getPath(FileName, root);

            using (FileStream stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            return FileName;
        }

        public static void DeleteFile(this string file, params string[] root)
        {
            if (File.Exists(_getPath(file,root)))
            {
                File.Delete(_getPath(file, root));
            }
        }




        private static string _getPath(this string FileName, params string[] root)
        {
            string path = string.Empty;
            foreach (string rootItem in root)
            { 
                path = Path.Combine(path, rootItem);
            }
            path = Path.Combine(path, FileName);

            return path;
        }
    }
}
