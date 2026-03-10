using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Files
{
    public record AzureFileDto
    (
        string FileName,
        string Url
        );
}
