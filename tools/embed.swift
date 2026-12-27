// Reads {"page": ["sentence", ...]} on stdin, writes {"page": [mean sentence vector]}.
// Uses the macOS built-in English sentence embedding, so no page text leaves this Mac.
import Foundation
import NaturalLanguage

let input = try JSONSerialization.jsonObject(with: FileHandle.standardInput.readDataToEndOfFile()) as! [String: [String]]
guard let model = NLEmbedding.sentenceEmbedding(for: .english) else {
    FileHandle.standardError.write("No English sentence embedding on this Mac\n".data(using: .utf8)!)
    exit(1)
}
var out: [String: [Double]] = [:]
for (page, sentences) in input {
    var sum = [Double](repeating: 0, count: model.dimension)
    var n = 0.0
    for s in sentences {
        guard let v = model.vector(for: s.lowercased()) else { continue }
        for i in 0..<v.count { sum[i] += v[i] }
        n += 1
    }
    if n > 0 { out[page] = sum.map { $0 / n } }
}
FileHandle.standardOutput.write(try JSONSerialization.data(withJSONObject: out))
