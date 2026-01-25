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

        public static async Task CreateFile(this IFormFile file,params string[] root)
        {
            string FileName = string.Concat(Guid.NewGuid(), Path.GetExtension(file.FileName));

            string path = string.Empty;
            foreach (string rootItem in root)
            {
                Path.Combine(path, rootItem);
            }
         
            Path.Combine(path, FileName);

            using(FileStream stream =new FileStream(path, FileMode.Create))
            {
               await file.CopyToAsync(stream);
            }
        }
    }
}
