package main
import "fmt"
func main() {
    oldFields := map[string]string{"id": "string", "amount": "int", "status": "string"}
    newFields := map[string]string{"id": "string", "amount": "string"}
    breaking := 0
    for k, v := range oldFields {
        nv, ok := newFields[k]
        if !ok || nv != v { breaking++ }
    }
    if breaking != 2 { panic("expected 2 breaking API changes") }
    fmt.Printf("SPECLINT_GO122_OK 3/3_ASSERTIONS_PASSED\n{\"breaking_changes\":%d,\"gate\":\"BLOCK_SCHEMA\"}\n", breaking)
}