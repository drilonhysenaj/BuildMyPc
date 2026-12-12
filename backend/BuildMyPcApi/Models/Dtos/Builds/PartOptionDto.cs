namespace BuildMyPcApi.Models.Dtos.Builds;

/// <summary>
/// A përputhet një produkt me pjesët që useri i ka zgjedhur deri tash.
/// </summary>
public class PartOptionDto
{
    public int ProductId { get; set; }

    /// <summary>"Compatible", "Warning" ose "Incompatible".</summary>
    public string Status { get; set; } = "Compatible";

    /// <summary>Pse s'shkon, ose pse ka paralajmërim. Bosh kur shkon.</summary>
    public List<string> Reasons { get; set; } = [];
}